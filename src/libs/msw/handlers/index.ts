import jobsHandler from "./jobs";
import jobDetailHandler from "./jobDetail";

const handlers = [...jobsHandler, ...jobDetailHandler];

export default handlers;
