import { type RouteConfig, layout, index, route } from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [
    index("routes/home.tsx"),
    route("cars", "routes/cars.tsx"),
    route("cars/:id", "routes/cars.$id.tsx"),
  ]),
] satisfies RouteConfig;
