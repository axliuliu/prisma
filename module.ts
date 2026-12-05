import { appRoot } from "@prisma/composer";
import webService from "./service.ts";

export default appRoot("node-xhttp", ({ provision }) => {
  provision(webService);
});
