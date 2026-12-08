import { InjectionToken } from "@angular/core";

export interface ProjectConfig {
  maxProjects: number;
  minBudget: number;
}

export const PROJECT_CONFIG = new InjectionToken<ProjectConfig>('PROJECT_CONFIG', {
  providedIn: 'root',
  factory: () => ({ maxProjects: 10, minBudget: 1000 })
});

//Правка по обратной связи, вынесено в отдельный файл
