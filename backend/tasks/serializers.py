from rest_framework import serializers
from .models import Task, TaskDependency

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'


class TaskDependencySerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskDependency
        fields = '__all__'

    def validate(self, data):
        if data['task'] == data['depends_on']:
            raise serializers.ValidationError("A task cannot depend on itself.")
        return data
