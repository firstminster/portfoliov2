import React, { useState } from "react";
import SectionTitle from "./SectionTitle";
import MotherBoard from "./works/MotherBoard";
import WoodCore from "./works/WoodCore";
import SalarioPay from "./works/SalarioPay";

const Experience = () => {
  const [workSalario, setworkSalario] = useState(true);
  const [workWoodcore, setworkWoodcore] = useState(false);
  const [workMotherboard, setworkMotherboard] = useState(false);

  const handleworkSalario = () => {
    setworkSalario(true);
    setworkMotherboard(false);
    setworkWoodcore(false);
  };

  const handleworkMotherboard = () => {
    setworkSalario(false);
    setworkMotherboard(true);
    setworkWoodcore(false);
  };

  const handleworkWoodcore = () => {
    setworkSalario(false);
    setworkMotherboard(false);
    setworkWoodcore(true);
  };

  return (
    <section
      id="experience"
      className="max-w-containerxs mx-auto py-10 lgl:py-24 px-4"
    >
      <SectionTitle title="Where I have Worked" titleNo="02" />
      <div className="w-full mt-10 flex flex-col md:flex-row gap-16">
        <ul className="md:w-fit md:min-w-32 md:shrink-0 flex flex-col whitespace-nowrap">
          <li
            onClick={handleworkSalario}
            className={`${workSalario ? "border-l-textGreen text-textGreen" : "border-l-hoverColor text-textDark"} border-l-2  bg-transparent hover:bg-[#112240] py-3 text-sm cursor-pointer duration-300 px-8`}
          >
            SalarioPay
          </li>
          <li
            onClick={handleworkWoodcore}
            className={`${workWoodcore ? "border-l-textGreen text-textGreen" : "border-l-hoverColor text-textDark"} border-l-2  bg-transparent hover:bg-[#112240] py-3 text-sm cursor-pointer duration-300 px-8`}
          >
            WoodCore
          </li>
          <li
            onClick={handleworkMotherboard}
            className={`${workMotherboard ? "border-l-textGreen text-textGreen" : "border-l-hoverColor text-textDark"} border-l-2  bg-transparent hover:bg-[#112240] py-3 text-sm cursor-pointer duration-300 px-8`}
          >
            Usemotherboard
          </li>
        </ul>
        {workSalario && <SalarioPay />}
        {workWoodcore && <WoodCore />}
        {workMotherboard && <MotherBoard />}
      </div>
    </section>
  );
};

export default Experience;
