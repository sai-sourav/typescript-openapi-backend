import { Router } from "express";

export interface Module {
  prefix: string;
  routes: Router;
}
