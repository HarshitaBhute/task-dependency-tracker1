import { useRef, useEffect, useState } from "react";

export default function Graph({ tasks, dependencies }) {
  const canvasRef = useRef(null);

  const [nodes, setNodes] = useState([]);
  const [dragging, setDragging] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [scale, setScale] = useState(1);

  // Initialize nodes
  useEffect(() => {
    setNodes(
      tasks.map((t, i) => ({
        ...t,
        x: 120,
        y: 100 + i * 80,
      }))
    );
  }, [tasks]);

  useEffect(() => {
    draw();
  }, [nodes, dependencies, selectedNode, scale]);

  const getColor = (status) => {
    if (status === "completed") return "#22c55e";
    if (status === "in_progress") return "#3b82f6";
    if (status === "blocked") return "#ef4444";
    return "#9ca3af";
  };

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(scale, scale);

    // Draw edges
    dependencies.forEach((d) => {
      const from = nodes.find((n) => n.id === d.depends_on);
      const to = nodes.find((n) => n.id === d.task);
      if (!from || !to) return;

      const highlight =
        selectedNode &&
        (from.id === selectedNode || to.id === selectedNode);

      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = highlight ? "#facc15" : "#555";
      ctx.lineWidth = highlight ? 3 : 1;
      ctx.stroke();
    });

    // Draw nodes
    nodes.forEach((n) => {
      const faded =
        selectedNode &&
        n.id !== selectedNode &&
        !dependencies.some(
          (d) =>
            d.task === n.id ||
            d.depends_on === n.id ||
            d.task === selectedNode ||
            d.depends_on === selectedNode
        );

      ctx.beginPath();
      ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
      ctx.fillStyle = faded ? "#374151" : getColor(n.status);
      ctx.fill();

      if (n.id === selectedNode) {
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      ctx.fillStyle = "white";
      ctx.font = "12px sans-serif";
      ctx.fillText(n.title, n.x + 26, n.y + 4);
    });

    ctx.restore();
  };

  // Mouse interactions
  const getMousePos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / scale,
      y: (e.clientY - rect.top) / scale,
    };
  };

  const onMouseDown = (e) => {
    const { x, y } = getMousePos(e);

    nodes.forEach((n) => {
      if (Math.hypot(n.x - x, n.y - y) < 20) {
        setDragging(n.id);
        setSelectedNode(n.id);
      }
    });
  };

  const onMouseMove = (e) => {
    if (!dragging) return;
    const { x, y } = getMousePos(e);

    setNodes((prev) =>
      prev.map((n) =>
        n.id === dragging ? { ...n, x, y } : n
      )
    );
  };

  const onMouseUp = () => setDragging(null);

  // Zoom handler
  const onWheel = (e) => {
    e.preventDefault();
    setScale((prev) =>
      Math.min(2, Math.max(0.5, prev - e.deltaY * 0.001))
    );
  };

  // Export PNG
  const exportPNG = () => {
    const link = document.createElement("a");
    link.download = "task-graph.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-400">
          Scroll to zoom • Drag nodes • Click to highlight
        </p>
        <button
          onClick={exportPNG}
          className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded text-sm"
        >
          Export PNG
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onWheel={onWheel}
        className="border border-gray-700 rounded-xl bg-gray-900 cursor-pointer"
      />
    </div>
  );
}
