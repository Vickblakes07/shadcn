"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl">Todo List</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add a task"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />
            <Button onClick={addTask}>Add</Button>
          </div>

          <Separator />

          <div className="space-y-3">
            {tasks.map(task => (
              <div key={task.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Checkbox checked={task.done} onCheckedChange={() => toggleTask(task.id)} />
                  <span className={task.done ? "line-through text-muted-foreground" : ""}>
                    {task.text}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={task.done ? "secondary" : "default"}>
                    {task.done ? "Done" : "Pending"}
                  </Badge>
                  <Button variant="ghost" size="sm" onClick={() => deleteTask(task.id)}>
                    ✕
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
