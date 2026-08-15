import {
  motion
} from "framer-motion";


const StatCard = ({
  title,
  value,
  change,
  icon: Icon
}) => {

  return (
    <motion.div
      className="stat-card"
      initial={{
        opacity: 0,
        y: 15
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
    >

      <div className="stat-top">

        <span className="stat-title">
          {title}
        </span>

        <div className="stat-icon">
          <Icon size={20} />
        </div>

      </div>


      <div className="stat-value">
        {value}
      </div>


      {change && (
        <div className="stat-change">
          {change}
        </div>
      )}

    </motion.div>
  );
};


export default StatCard;