import { motion } from "framer-motion";
import { TiArrowForward } from "react-icons/ti";

const WoodCore = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="w-full"
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont">
        Frontend Engineer{" "}
        <a
          className="text-textLight hover:text-textGreen duration-300"
          href="https://www.woodcore.co/"
          target="_blank"
        >
          <span className="text-textGreen tracking-wide">@WoodCore</span>
        </a>{" "}
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        April 2024 - December 2024
      </p>
      <ul className="text-sm mt-6 flex flex-col gap-3">
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Collaborated with an engineering team to build the web interface for a
          cloud-native core banking platform using React, TypeScript and
          Tailwind CSS, serving financial institutions in Nigeria, Gambia and
          Zimbabwe, primarily microfinance and tier-2 banks.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Developed 15+ screens for savings and loan account management,
          including account opening, loan applications, repayment schedules and
          transaction history, turning complex banking operations into clear
          workflows for bank staff.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Built virtual card issuance and digital payment interfaces integrated
          with REST APIs, helping institutions launch digital banking products
          without building custom infrastructure.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Created 50+ reusable, modular UI components aligned with Woodcore’s
          composable architecture, so institutions could enable only the modules
          they needed.
        </li>
        {/* <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Implemented role-based access in the UI for admins, loan officers and
          tellers, protecting sensitive financial data in line with banking
          security requirements.
        </li> */}
      </ul>
    </motion.div>
  );
};

export default WoodCore;
