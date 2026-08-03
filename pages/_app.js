import "@/styles/global.scss";
import ReduxProvider from "@/store/ReduxProvider";

function MyApp({ Component, pageProps }) {
  return (
    <ReduxProvider>
      <Component {...pageProps} />
    </ReduxProvider>
  );
}

export default MyApp;
