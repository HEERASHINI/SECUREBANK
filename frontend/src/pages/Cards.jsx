import {
  CreditCard,
  Plus,
  Lock
} from "lucide-react";

import {
  motion
} from "framer-motion";


const Cards = () => {

  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
    >

      <div className="page-header">

        <div>

          <h1>
            My Cards
          </h1>

          <p>
            Manage your SecureBank
            debit cards.
          </p>

        </div>


        <button className="primary-button">

          <Plus
            size={16}
            style={{
              verticalAlign:
                "middle",
              marginRight: "6px"
            }}
          />

          Add Card

        </button>

      </div>


      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px"
        }}
      >

        <div className="bank-card">

          <div className="card-brand">

            <strong>
              SecureBank
            </strong>

            <CreditCard size={27} />

          </div>


          <div
            className="card-chip"
          />


          <div className="card-number">
            4532  ****  ****  8721
          </div>


          <div className="card-footer">

            <div>

              <small>
                CARD HOLDER
              </small>

              <strong>
                SECUREBANK USER
              </strong>

            </div>


            <div>

              <small>
                EXPIRES
              </small>

              <strong>
                12/30
              </strong>

            </div>

          </div>

        </div>


        <div className="panel">

          <h3>
            Card Controls
          </h3>


          <div
            style={{
              marginTop: "20px"
            }}
          >

            <button
              className="secondary-button"
              style={{
                width: "100%",
                marginBottom: "12px"
              }}
            >
              <Lock
                size={16}
                style={{
                  verticalAlign:
                    "middle",
                  marginRight: "7px"
                }}
              />

              Block Card

            </button>


            <p
              style={{
                color: "#64748b",
                fontSize: "12px",
                lineHeight: 1.6
              }}
            >
              Temporarily block your
              card if you suspect
              suspicious activity.
            </p>

          </div>

        </div>

      </div>

    </motion.div>
  );
};


export default Cards;