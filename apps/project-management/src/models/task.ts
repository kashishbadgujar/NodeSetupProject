import { Model, Sequelize, DataTypes } from 'sequelize';

interface TaskAttributes {
  id?: string;
  description?: string;
  status?: 'To Do' | 'In Progress' | 'Completed';
  project_id?: string;
  created_at?: Date;
  updated_at?: Date;
}

export default (sequelize: Sequelize) => {
  class Task extends Model<TaskAttributes> {
    public id!: string;
    public description!: string;
    public status!: 'To Do' | 'In Progress' | 'Completed';
    public project_id!: string;

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
  }

  Task.init(
    {
      description: DataTypes.TEXT,
      status: DataTypes.ENUM('To Do', 'In Progress', 'Completed'),
      project_id: DataTypes.UUID,
    },
    {
      sequelize,
      modelName: 'Task',
      tableName: 'tasks',
      underscored: true,
    },
  );

  return Task;
};
