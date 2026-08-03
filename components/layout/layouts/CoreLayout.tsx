import RootLayout from "./RootLayout";
import Header from "../header";
import Footer from "../footer";
import Head from "next/head";


interface CoreLayoutProps {
  children: React.ReactNode;
  headerClassName?: string; // Add a prop for the header class
}

const CoreLayout: React.FC<CoreLayoutProps> = ({ children, headerClassName }) => {
  return (
    <RootLayout>
      <Head>       
       <meta charSet="utf-8" />
       <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
       <link rel="icon" href="/assets/images/logo-icon.svg" />
       <title>Dialorbit Tele Communication</title>       
      </Head>
      <Header className={headerClassName}  />
      {children}
      <Footer />
    </RootLayout>
  );
};

export default CoreLayout;
