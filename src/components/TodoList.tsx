import { useMemo, useState } from 'react';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

const initialTodos: TodoItem[] = [
  { id: 1, text: '整理今天最重要的一件事', completed: false },
  { id: 2, text: '喝水，顺手看一眼工资', completed: false },
];

export function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);
  const [draft, setDraft] = useState('');

  const completedCount = useMemo(() => todos.filter((todo) => todo.completed).length, [todos]);
  const activeCount = todos.length - completedCount;

  const addTodo = () => {
    const text = draft.trim();

    if (!text) {
      return;
    }

    setTodos((currentTodos) => [
      {
        id: Date.now(),
        text,
        completed: false,
      },
      ...currentTodos,
    ]);
    setDraft('');
  };

  const toggleTodo = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  return (
    <section className="panel todo-panel" aria-labelledby="todo-title">
      <div className="section-heading">
        <p className="eyebrow">To Do List</p>
        <h2 id="todo-title">今天要做什么</h2>
      </div>

      <div className="todo-composer">
        <input
          type="text"
          value={draft}
          placeholder="输入一个任务"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              addTodo();
            }
          }}
        />
        <button className="primary-button" type="button" onClick={addTodo}>
          添加
        </button>
      </div>

      <div className="todo-stats" aria-label="任务统计">
        <span>未完成 {activeCount}</span>
        <span>已完成 {completedCount}</span>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li className={todo.completed ? 'todo-item completed' : 'todo-item'} key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button type="button" onClick={() => deleteTodo(todo.id)} aria-label={`删除 ${todo.text}`}>
              删除
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
