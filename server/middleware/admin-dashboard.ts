export default defineEventHandler((event) => {
  console.log("New request: " + getRequestURL(event));
  console.log("MIDDLEWARE:", getRequestURL(event).toString());
  console.log("METHOD:", event.node.req.method);
});
