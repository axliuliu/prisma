import { appRoot } from "@prisma/composer";
import webService from "./service.mjs";

export default appRoot("node-xhttp", ({ provision }) => {
  provision(webService);
});
