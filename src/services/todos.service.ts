import { AppDataSource } from "../config/data-source";
import { Todos } from "../entities/Todos";

const todoRepo = AppDataSource.getRepository(Todos);

interface TodoProps {
  todo: string;
  todoType: string;
  isCompleted: boolean;
}

export const getTodos = async () => {
  const todos = await todoRepo.find();

  return {
    todos
  };
};

export const CreateTodo = async ({ todo, todoType }: TodoProps) => {
  const task = todoRepo.create({ todo, todoType });

  await todoRepo.save(task);

  return {
    message: "Todo Added successfully"
  };
};

export const UpdateTodo = async (id: number, reqData: TodoProps) => {
  const todoItem = await todoRepo.findOneBy({ id });

  if (!todoItem) {
    throw new Error("Todo not found!");
  }

  todoRepo.merge(todoItem, reqData);

  await todoRepo.save(reqData);

  return {
    maessage: "Todo updated successfully"
  };
};

export const getTodo = async (id: number) => {
  const todoItem = await todoRepo.findOneBy({ id });

  if (!todoItem) {
    throw new Error("Todo not found!");
  }

  return {
    todo: todoItem
  };
};

export const deleteTodo = async (id: number) => {
  const todoItem = await todoRepo.findOneBy({ id });

  if (!todoItem) {
    throw new Error("Todo not found!");
  }

  await todoRepo.delete(id);

  return {
    message: "Todo deleted successfully"
  };
};
