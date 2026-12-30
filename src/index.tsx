import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
import { Root } from "./Root";
import Home from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";

import "./index.css";

// Every project page carries its own game package, and Pianora drags in Tone.js
// on top of that. Imported eagerly they all landed in the one bundle each
// visitor downloads before seeing anything, whether or not they ever opened a
// game. `lazy` fetches a page's code the first time someone asks for that
// route. The shell, the home page, and the error page stay eager: they are
// what a first visit renders.
const router = createBrowserRouter([
  {
    path: "/",
    // A client-side navigation keeps the old page's scroll offset unless
    // something resets it, so a link followed from halfway down opened the
    // next page halfway down. ScrollRestoration starts a new page at the top,
    // or at its anchor, and puts Back where the reader was. It sits beside
    // the shell because it only works under a data router, and the shell's
    // tests render it in a MemoryRouter.
    element: (
      <>
        <Root />
        <ScrollRestoration />
      </>
    ),
    errorElement: <ErrorPage />,
    children: [
      // The home page is the index route rather than a nested <Routes> beside
      // the shell's <Outlet>, so every page reaches the shell the same way.
      {
        index: true,
        Component: Home,
      },
      {
        path: "blog",
        lazy: () =>
          import("./pages/BlogIndexPage").then((m) => ({
            Component: m.BlogIndexPage,
          })),
      },
      {
        path: "blog/:slug",
        lazy: () =>
          import("./pages/BlogPostPage").then((m) => ({
            Component: m.BlogPostPage,
          })),
      },
      {
        path: "contact-me",
        lazy: () =>
          import("./pages/ContactMePage").then((m) => ({
            Component: m.ContactMePage,
          })),
      },
      {
        path: "resume",
        lazy: () =>
          import("./pages/ResumePage").then((m) => ({
            Component: m.ResumePage,
          })),
      },
      {
        path: "mine-sweeper",
        lazy: () =>
          import("./pages/MineSweeperPage").then((m) => ({
            Component: m.MineSweeperPage,
          })),
      },
      {
        path: "tic-tac-nora",
        lazy: () =>
          import("./pages/TicTacNoraPage").then((m) => ({
            Component: m.TicTacNoraPage,
          })),
      },
      {
        path: "anoraconda",
        lazy: () =>
          import("./pages/AnoracondaPage").then((m) => ({
            Component: m.AnoracondaPage,
          })),
      },
      {
        path: "arkanora",
        lazy: () =>
          import("./pages/ArkanoraPage").then((m) => ({
            Component: m.ArkanoraPage,
          })),
      },
      {
        path: "pianora",
        lazy: () =>
          import("./pages/PianoraPage").then((m) => ({
            Component: m.PianoraPage,
          })),
      },
      {
        path: "space-invaders",
        lazy: () =>
          import("./pages/SpaceInvadersPage").then((m) => ({
            Component: m.SpaceInvadersPage,
          })),
      },
      {
        path: "legends-of-noragon",
        lazy: () =>
          import("./pages/NoragonPage").then((m) => ({
            Component: m.NoragonPage,
          })),
      },
      {
        path: "crucinora",
        lazy: () =>
          import("./pages/CruciNoraPage").then((m) => ({
            Component: m.CruciNoraPage,
          })),
      },
      {
        path: "nora-bene",
        lazy: () =>
          import("./pages/NoraBenePage").then((m) => ({
            Component: m.NoraBenePage,
          })),
      },
      {
        path: "noratives",
        lazy: () =>
          import("./pages/NorativesPage").then((m) => ({
            Component: m.NorativesPage,
          })),
      },
      {
        path: "noradar",
        lazy: () =>
          import("./pages/NoradarPage").then((m) => ({
            Component: m.NoradarPage,
          })),
      },
      {
        path: "linora",
        lazy: () =>
          import("./pages/LinoraPage").then((m) => ({
            Component: m.LinoraPage,
          })),
      },
      {
        path: "dinora",
        lazy: () =>
          import("./pages/DinoraPage").then((m) => ({
            Component: m.DinoraPage,
          })),
      },
    ],
  },
]);

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
