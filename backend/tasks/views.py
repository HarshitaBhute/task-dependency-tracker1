from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Task, TaskDependency
from .serializers import TaskSerializer, TaskDependencySerializer
# helper function for auto status update
def update_task_status_based_on_dependencies(task):
    dependencies = task.dependencies.all()  # TaskDependency objects

    if not dependencies.exists():
        return  # no dependencies → no auto update

    statuses = [dep.depends_on.status for dep in dependencies]

    if "blocked" in statuses:
        task.status = "blocked"
    elif all(status == "completed" for status in statuses):
        task.status = "in_progress"
    else:
        task.status = "pending"

    task.save()

class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

    def perform_update(self, serializer):
        task = serializer.save()

        # If task is completed, update dependent tasks
        if task.status == "completed":
            dependent_tasks = Task.objects.filter(
                dependencies__depends_on=task
            ).distinct()

            for dependent in dependent_tasks:
                update_task_status_based_on_dependencies(dependent)



class TaskDependencyViewSet(viewsets.ModelViewSet):
    queryset = TaskDependency.objects.all()
    serializer_class = TaskDependencySerializer

    def create(self, request, *args, **kwargs):
        task_id = int(request.data.get("task"))
        depends_on_id = int(request.data.get("depends_on"))

        if task_id == depends_on_id:
            return Response(
                {"error": "Task cannot depend on itself"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Build graph
        graph = {}
        for dep in TaskDependency.objects.all():
            graph.setdefault(dep.task_id, []).append(dep.depends_on_id)

        # Add new edge temporarily
        graph.setdefault(task_id, []).append(depends_on_id)

        visited = set()
        stack = []

        def dfs(node):
            if node in stack:
                return stack[stack.index(node):] + [node]

            if node in visited:
                return None

            visited.add(node)
            stack.append(node)

            for neighbor in graph.get(node, []):
                cycle = dfs(neighbor)
                if cycle:
                    return cycle

            stack.pop()
            return None

        cycle = dfs(task_id)

        if cycle:
            return Response(
                {
                    "error": "Circular dependency detected",
                    "path": cycle
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        return super().create(request, *args, **kwargs)
