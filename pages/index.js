import Head from "next/head";
import TutorialLayout from "../components/TutorialLayout/TutorialLayout";
import RotatePrompt from "../components/RotatePrompt/RotatePrompt";
import tutorialSteps from "../data/tutorial-steps";

export default function Home() {
  return (
    <>
      <Head>
        <title>How to Play Slingo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <RotatePrompt />
      <TutorialLayout steps={tutorialSteps} />
    </>
  );
}
