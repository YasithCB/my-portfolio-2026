import Footer from "@layouts/footers/Index";
import TopBackground from "@layouts/top-background/Index";
import ClientInfoBar from "@/src/app/_components/ClientInfoBar";
import AppData from "@data/app.json";

export const metadata = {
    title: {
        default: "Home",
    },
    description: AppData.settings.siteDescription,
};

const PagesLayouts = ({
  children
}) => {
  return (
    <>
      {/* mobile top bar */}
      <div className="art-mobile-top-bar"></div>
      
      {/* app wrapper */}
      <div className="art-app-wrapper">
        
        {/* app container */}
        <div className="art-app-container">

          <ClientInfoBar />

          {/* content */}
          <div className="art-content">

            <TopBackground />
              
            {/* swup container */}
            <div className="transition-fade" id="swup">

              {/* scroll frame */}
              {/*<Scrollbar>*/}
              <div id="scrollbar" className="art-scroll-frame">

                {children}

                <Footer layout={"default"} />

              </div>
              {/*</Scrollbar>*/}
              {/* scroll frame end */}

            </div>
            {/* swup container end */}

          </div>
          {/* content end */}

          {/*<MenuBar />*/}

        </div>
        {/* app container end */}

      </div>
      {/* app wrapper end */}
    </>
  );
};
export default PagesLayouts;
