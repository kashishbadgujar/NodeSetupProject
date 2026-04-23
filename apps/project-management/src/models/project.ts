import { Model, Sequelize, DataTypes } from 'sequelize';

interface ProjectAttributes {
  id?: string;
  name?: string;
  description?: string;
  start_date?: Date;
  end_date?: Date;
  created_at?: Date;
  updated_at?: Date;
}

export default (sequelize: Sequelize) => {
  class Project extends Model<ProjectAttributes> {
    public id!: string;
    public name!: string;
    public description!: string;
    public start_date!: Date;
    public end_date!: Date;

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
  }

  Project.init(
    {
      name: DataTypes.TEXT,
      description: DataTypes.TEXT,
      start_date: DataTypes.DATE,
      end_date: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: 'Project',
      tableName: 'projects',
      underscored: true,
    },
  );

  return Project;
};
