import dev from "./environment";
import prod from "./environment.prod";

const environment = import.meta.env.PROD ? prod : dev;

export default environment;