import { motion } from "framer-motion";
import { TiArrowForward } from "react-icons/ti";

const MotherBoard = () => {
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
          href="https://www.usemotherboard.com/"
          target="_blank"
        >
          <span className="text-textGreen tracking-wide">@Motherboard</span>
        </a>{" "}
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        January 2023 - March 2024
      </p>
      <ul className="text-sm mt-6 flex flex-col gap-3">
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Collaborated with a cross-functional team to build the employee
          benefits platform using Next.js and TypeScript, serving 200+ companies
          and 10,000+ employees across health, food, fuel and lifestyle
          benefits.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Developed benefit selection and voucher redemption flows connecting
          employees to 500+ partner vendors, letting employees choose and redeem
          their own benefits instead of relying on HR.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Built HMO plan comparison and enrolment interfaces covering 10+ health
          insurance providers, helping employees pick the right health plan for
          themselves and their dependants.
        </li>
        <li className="flex gap-2 text-textDark">
          <span className="text-textGreen mt-1">
            <TiArrowForward />
          </span>
          Built HR admin tools for workforce grouping and bulk benefit
          assignment, reducing the manual work of administering benefits across
          large teams.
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

export default MotherBoard;
