import FreeTrialForm from "@/components/Forms/FreeTrialForm";
import { BsCrop } from "react-icons/bs";

const FreeTrialPage: React.FC = () => {
  return (
    <>
      <section className="auth-page">
        <div className="container">
          <div className="main">
            <div className="first">
              <div className="content text-white">
                <h1>Welcome to Start Free trial</h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Architecto numquam nobis praesentium odio iste nulla dolorem,
                  quibusdam aperiam mollitia impedit qui. Explicabo tempora
                  similique ipsum vero esse, ratione cupiditate quisquam. Lorem
                  ipsum dolor sit amet consectetur adipisicing elit. Quo
                  distinctio sunt natus architecto excepturi fugit? Sint,
                  aspernatur voluptatem deserunt, temporibus aut impedit harum
                  iure aliquam recusandae non voluptates quod. Nihil?
                </p>

                <h4>What can you do with the dashboard?</h4>
                <ul>
                  <li>
                    <BsCrop /> Build quicker communication flows
                  </li>
                  <li>
                    <BsCrop /> Design your agent view
                  </li>
                  <li>
                    <BsCrop /> Communicate with customers using free SMS & call
                    credits
                  </li>
                  <li>
                    <BsCrop /> Customize your dashboard to fit your unique
                    business needs
                  </li>
                  <li>
                    <BsCrop /> Set up automation with bots and AI
                  </li>
                  <li>
                    <BsCrop /> Get access to 24/7 customer support and resources
                  </li>
                  <li>
                    <BsCrop /> Streamline your workflow and reduce response time
                  </li>
                  <li>
                    <BsCrop /> Manage multiple channels like SMS, chat, voice,
                    email and more
                  </li>
                  <li>
                    <BsCrop /> Set up automation with bots and AI
                  </li>
                  <li>
                    <BsCrop /> Get access to 24/7 customer support and resources
                  </li>
                  <li>
                    <BsCrop /> Streamline your workflow and reduce response time
                  </li>
                  <li>
                    <BsCrop /> Manage multiple channels like SMS, chat, voice,
                    email and more
                  </li>
                </ul>
              </div>
            </div>
            <div className="second bg-white">
              <div className="title">Start Free Trial</div>
              <FreeTrialForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FreeTrialPage;
