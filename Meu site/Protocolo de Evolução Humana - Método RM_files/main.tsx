import __vite__cjsImport0_react_jsxDevRuntime from "/@fs/home/ubuntu/protocolo-evolucao-rm/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=006570c9"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import { trpc } from "/src/lib/trpc.ts";
import { UNAUTHED_ERR_MSG } from "/@fs/home/ubuntu/protocolo-evolucao-rm/shared/const.ts";
import { QueryClient, QueryClientProvider } from "/@fs/home/ubuntu/protocolo-evolucao-rm/node_modules/.vite/deps/@tanstack_react-query.js?v=006570c9";
import { httpBatchLink, TRPCClientError } from "/@fs/home/ubuntu/protocolo-evolucao-rm/node_modules/.vite/deps/@trpc_client.js?v=006570c9";
import __vite__cjsImport5_reactDom_client from "/@fs/home/ubuntu/protocolo-evolucao-rm/node_modules/.vite/deps/react-dom_client.js?v=006570c9"; const createRoot = __vite__cjsImport5_reactDom_client["createRoot"];
import superjson from "/@fs/home/ubuntu/protocolo-evolucao-rm/node_modules/.vite/deps/superjson.js?v=006570c9";
import App from "/src/App.tsx";
import { getLoginUrl } from "/src/const.ts";
import "/src/index.css";
const queryClient = new QueryClient();
const redirectToLoginIfUnauthorized = (error) => {
  if (!(error instanceof TRPCClientError)) return;
  if (typeof window === "undefined") return;
  const isUnauthorized = error.message === UNAUTHED_ERR_MSG;
  if (!isUnauthorized) return;
  window.location.href = getLoginUrl();
};
queryClient.getQueryCache().subscribe((event) => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.query.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Query Error]", error);
  }
});
queryClient.getMutationCache().subscribe((event) => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.mutation.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Mutation Error]", error);
  }
});
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      fetch(input, init) {
        return globalThis.fetch(input, {
          ...init ?? {},
          credentials: "include"
        });
      }
    })
  ]
});
createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxDEV(trpc.Provider, { client: trpcClient, queryClient, children: /* @__PURE__ */ jsxDEV(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
    fileName: "/home/ubuntu/protocolo-evolucao-rm/client/src/main.tsx?v=fAc2HLH6WLfn3KWOZZGGb",
    lineNumber: 58,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/home/ubuntu/protocolo-evolucao-rm/client/src/main.tsx?v=fAc2HLH6WLfn3KWOZZGGb",
    lineNumber: 57,
    columnNumber: 5
  }, this) }, void 0, false, {
    fileName: "/home/ubuntu/protocolo-evolucao-rm/client/src/main.tsx?v=fAc2HLH6WLfn3KWOZZGGb",
    lineNumber: 56,
    columnNumber: 3
  }, this)
);

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBeURNO0FBekROLFNBQVNBLFlBQVk7QUFDckIsU0FBU0Msd0JBQXdCO0FBQ2pDLFNBQVNDLGFBQWFDLDJCQUEyQjtBQUNqRCxTQUFTQyxlQUFlQyx1QkFBdUI7QUFDL0MsU0FBU0Msa0JBQWtCO0FBQzNCLE9BQU9DLGVBQWU7QUFDdEIsT0FBT0MsU0FBUztBQUNoQixTQUFTQyxtQkFBbUI7QUFDNUIsT0FBTztBQUVQLE1BQU1DLGNBQWMsSUFBSVIsWUFBWTtBQUVwQyxNQUFNUyxnQ0FBZ0NBLENBQUNDLFVBQW1CO0FBQ3hELE1BQUksRUFBRUEsaUJBQWlCUCxpQkFBa0I7QUFDekMsTUFBSSxPQUFPUSxXQUFXLFlBQWE7QUFFbkMsUUFBTUMsaUJBQWlCRixNQUFNRyxZQUFZZDtBQUV6QyxNQUFJLENBQUNhLGVBQWdCO0FBRXJCRCxTQUFPRyxTQUFTQyxPQUFPUixZQUFZO0FBQ3JDO0FBRUFDLFlBQVlRLGNBQWMsRUFBRUMsVUFBVSxDQUFBQyxVQUFTO0FBQzdDLE1BQUlBLE1BQU1DLFNBQVMsYUFBYUQsTUFBTUUsT0FBT0QsU0FBUyxTQUFTO0FBQzdELFVBQU1ULFFBQVFRLE1BQU1HLE1BQU1DLE1BQU1aO0FBQ2hDRCxrQ0FBOEJDLEtBQUs7QUFDbkNhLFlBQVFiLE1BQU0scUJBQXFCQSxLQUFLO0FBQUEsRUFDMUM7QUFDRixDQUFDO0FBRURGLFlBQVlnQixpQkFBaUIsRUFBRVAsVUFBVSxDQUFBQyxVQUFTO0FBQ2hELE1BQUlBLE1BQU1DLFNBQVMsYUFBYUQsTUFBTUUsT0FBT0QsU0FBUyxTQUFTO0FBQzdELFVBQU1ULFFBQVFRLE1BQU1PLFNBQVNILE1BQU1aO0FBQ25DRCxrQ0FBOEJDLEtBQUs7QUFDbkNhLFlBQVFiLE1BQU0sd0JBQXdCQSxLQUFLO0FBQUEsRUFDN0M7QUFDRixDQUFDO0FBRUQsTUFBTWdCLGFBQWE1QixLQUFLNkIsYUFBYTtBQUFBLEVBQ25DQyxPQUFPO0FBQUEsSUFDTDFCLGNBQWM7QUFBQSxNQUNaMkIsS0FBSztBQUFBLE1BQ0xDLGFBQWF6QjtBQUFBQSxNQUNiMEIsTUFBTUMsT0FBT0MsTUFBTTtBQUNqQixlQUFPQyxXQUFXSCxNQUFNQyxPQUFPO0FBQUEsVUFDN0IsR0FBSUMsUUFBUSxDQUFDO0FBQUEsVUFDYkUsYUFBYTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFBQSxFQUFDO0FBRU4sQ0FBQztBQUVEL0IsV0FBV2dDLFNBQVNDLGVBQWUsTUFBTSxDQUFFLEVBQUVDO0FBQUFBLEVBQzNDLHVCQUFDLEtBQUssVUFBTCxFQUFjLFFBQVFaLFlBQVksYUFDakMsaUNBQUMsdUJBQW9CLFFBQVFsQixhQUMzQixpQ0FBQyxTQUFEO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FBSSxLQUROO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FFQSxLQUhGO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FJQTtBQUNGIiwibmFtZXMiOlsidHJwYyIsIlVOQVVUSEVEX0VSUl9NU0ciLCJRdWVyeUNsaWVudCIsIlF1ZXJ5Q2xpZW50UHJvdmlkZXIiLCJodHRwQmF0Y2hMaW5rIiwiVFJQQ0NsaWVudEVycm9yIiwiY3JlYXRlUm9vdCIsInN1cGVyanNvbiIsIkFwcCIsImdldExvZ2luVXJsIiwicXVlcnlDbGllbnQiLCJyZWRpcmVjdFRvTG9naW5JZlVuYXV0aG9yaXplZCIsImVycm9yIiwid2luZG93IiwiaXNVbmF1dGhvcml6ZWQiLCJtZXNzYWdlIiwibG9jYXRpb24iLCJocmVmIiwiZ2V0UXVlcnlDYWNoZSIsInN1YnNjcmliZSIsImV2ZW50IiwidHlwZSIsImFjdGlvbiIsInF1ZXJ5Iiwic3RhdGUiLCJjb25zb2xlIiwiZ2V0TXV0YXRpb25DYWNoZSIsIm11dGF0aW9uIiwidHJwY0NsaWVudCIsImNyZWF0ZUNsaWVudCIsImxpbmtzIiwidXJsIiwidHJhbnNmb3JtZXIiLCJmZXRjaCIsImlucHV0IiwiaW5pdCIsImdsb2JhbFRoaXMiLCJjcmVkZW50aWFscyIsImRvY3VtZW50IiwiZ2V0RWxlbWVudEJ5SWQiLCJyZW5kZXIiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsibWFpbi50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgdHJwYyB9IGZyb20gXCJAL2xpYi90cnBjXCI7XG5pbXBvcnQgeyBVTkFVVEhFRF9FUlJfTVNHIH0gZnJvbSAnQHNoYXJlZC9jb25zdCc7XG5pbXBvcnQgeyBRdWVyeUNsaWVudCwgUXVlcnlDbGllbnRQcm92aWRlciB9IGZyb20gXCJAdGFuc3RhY2svcmVhY3QtcXVlcnlcIjtcbmltcG9ydCB7IGh0dHBCYXRjaExpbmssIFRSUENDbGllbnRFcnJvciB9IGZyb20gXCJAdHJwYy9jbGllbnRcIjtcbmltcG9ydCB7IGNyZWF0ZVJvb3QgfSBmcm9tIFwicmVhY3QtZG9tL2NsaWVudFwiO1xuaW1wb3J0IHN1cGVyanNvbiBmcm9tIFwic3VwZXJqc29uXCI7XG5pbXBvcnQgQXBwIGZyb20gXCIuL0FwcFwiO1xuaW1wb3J0IHsgZ2V0TG9naW5VcmwgfSBmcm9tIFwiLi9jb25zdFwiO1xuaW1wb3J0IFwiLi9pbmRleC5jc3NcIjtcblxuY29uc3QgcXVlcnlDbGllbnQgPSBuZXcgUXVlcnlDbGllbnQoKTtcblxuY29uc3QgcmVkaXJlY3RUb0xvZ2luSWZVbmF1dGhvcml6ZWQgPSAoZXJyb3I6IHVua25vd24pID0+IHtcbiAgaWYgKCEoZXJyb3IgaW5zdGFuY2VvZiBUUlBDQ2xpZW50RXJyb3IpKSByZXR1cm47XG4gIGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG5cbiAgY29uc3QgaXNVbmF1dGhvcml6ZWQgPSBlcnJvci5tZXNzYWdlID09PSBVTkFVVEhFRF9FUlJfTVNHO1xuXG4gIGlmICghaXNVbmF1dGhvcml6ZWQpIHJldHVybjtcblxuICB3aW5kb3cubG9jYXRpb24uaHJlZiA9IGdldExvZ2luVXJsKCk7XG59O1xuXG5xdWVyeUNsaWVudC5nZXRRdWVyeUNhY2hlKCkuc3Vic2NyaWJlKGV2ZW50ID0+IHtcbiAgaWYgKGV2ZW50LnR5cGUgPT09IFwidXBkYXRlZFwiICYmIGV2ZW50LmFjdGlvbi50eXBlID09PSBcImVycm9yXCIpIHtcbiAgICBjb25zdCBlcnJvciA9IGV2ZW50LnF1ZXJ5LnN0YXRlLmVycm9yO1xuICAgIHJlZGlyZWN0VG9Mb2dpbklmVW5hdXRob3JpemVkKGVycm9yKTtcbiAgICBjb25zb2xlLmVycm9yKFwiW0FQSSBRdWVyeSBFcnJvcl1cIiwgZXJyb3IpO1xuICB9XG59KTtcblxucXVlcnlDbGllbnQuZ2V0TXV0YXRpb25DYWNoZSgpLnN1YnNjcmliZShldmVudCA9PiB7XG4gIGlmIChldmVudC50eXBlID09PSBcInVwZGF0ZWRcIiAmJiBldmVudC5hY3Rpb24udHlwZSA9PT0gXCJlcnJvclwiKSB7XG4gICAgY29uc3QgZXJyb3IgPSBldmVudC5tdXRhdGlvbi5zdGF0ZS5lcnJvcjtcbiAgICByZWRpcmVjdFRvTG9naW5JZlVuYXV0aG9yaXplZChlcnJvcik7XG4gICAgY29uc29sZS5lcnJvcihcIltBUEkgTXV0YXRpb24gRXJyb3JdXCIsIGVycm9yKTtcbiAgfVxufSk7XG5cbmNvbnN0IHRycGNDbGllbnQgPSB0cnBjLmNyZWF0ZUNsaWVudCh7XG4gIGxpbmtzOiBbXG4gICAgaHR0cEJhdGNoTGluayh7XG4gICAgICB1cmw6IFwiL2FwaS90cnBjXCIsXG4gICAgICB0cmFuc2Zvcm1lcjogc3VwZXJqc29uLFxuICAgICAgZmV0Y2goaW5wdXQsIGluaXQpIHtcbiAgICAgICAgcmV0dXJuIGdsb2JhbFRoaXMuZmV0Y2goaW5wdXQsIHtcbiAgICAgICAgICAuLi4oaW5pdCA/PyB7fSksXG4gICAgICAgICAgY3JlZGVudGlhbHM6IFwiaW5jbHVkZVwiLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSksXG4gIF0sXG59KTtcblxuY3JlYXRlUm9vdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInJvb3RcIikhKS5yZW5kZXIoXG4gIDx0cnBjLlByb3ZpZGVyIGNsaWVudD17dHJwY0NsaWVudH0gcXVlcnlDbGllbnQ9e3F1ZXJ5Q2xpZW50fT5cbiAgICA8UXVlcnlDbGllbnRQcm92aWRlciBjbGllbnQ9e3F1ZXJ5Q2xpZW50fT5cbiAgICAgIDxBcHAgLz5cbiAgICA8L1F1ZXJ5Q2xpZW50UHJvdmlkZXI+XG4gIDwvdHJwYy5Qcm92aWRlcj5cbik7XG4iXSwiZmlsZSI6Ii9ob21lL3VidW50dS9wcm90b2NvbG8tZXZvbHVjYW8tcm0vY2xpZW50L3NyYy9tYWluLnRzeCJ9