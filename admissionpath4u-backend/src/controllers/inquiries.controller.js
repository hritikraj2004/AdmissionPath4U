const db = require("../config/db");

exports.createInquiry = async (req, res) => {
  const { full_name, phone, email, preferred_course, message, source_page } =
    req.body;

  try {
    const insertSql =
      "INSERT INTO inquiries (full_name, phone, email, preferred_course, message, source_page) VALUES (?,?,?,?,?,?)";
    db.run(
      insertSql,
      [full_name, phone, email, preferred_course, message, source_page],
      function (err) {
        if (err) {
          console.error(err);
          return res.status(500).json({ success: false, error: "Server error" });
        }

        const inquiryId = this.lastID;
        db.run(
          "INSERT INTO application_status (inquiry_id, status) VALUES (?,?)",
          [inquiryId, "new"],
          (statusErr) => {
            if (statusErr) {
              console.error(statusErr);
              return res
                .status(500)
                .json({ success: false, error: "Server error" });
            }

            res.json({ success: true });
          }
        );
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

exports.getInquiries = async (_req, res) => {
  try {
    const sql = `SELECT i.*, s.status, s.updated_at
      FROM inquiries i
      LEFT JOIN application_status s ON s.inquiry_id = i.inquiry_id
      ORDER BY i.inquiry_id DESC`;

    db.all(sql, [], (err, rows) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: "Server error" });
      }
      res.json(rows);
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

exports.updateInquiryStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    db.run(
      "UPDATE application_status SET status=?, updated_at=CURRENT_TIMESTAMP WHERE inquiry_id=?",
      [status, id],
      function (err) {
        if (err) {
          console.error(err);
          return res.status(500).json({ success: false, error: "Server error" });
        }

        if (this.changes === 0) {
          db.run(
            "INSERT INTO application_status (inquiry_id, status) VALUES (?,?)",
            [id, status],
            (insertErr) => {
              if (insertErr) {
                console.error(insertErr);
                return res
                  .status(500)
                  .json({ success: false, error: "Server error" });
              }
              res.json({ success: true });
            }
          );
        } else {
          res.json({ success: true });
        }
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

exports.deleteInquiry = async (req, res) => {
  const { id } = req.params;

  try {
    db.serialize(() => {
      db.run(
        "DELETE FROM application_status WHERE inquiry_id=?",
        [id],
        (statusErr) => {
          if (statusErr) {
            console.error(statusErr);
            return res
              .status(500)
              .json({ success: false, error: "Server error" });
          }

          db.run("DELETE FROM inquiries WHERE inquiry_id=?", [id], (err) => {
            if (err) {
              console.error(err);
              return res
                .status(500)
                .json({ success: false, error: "Server error" });
            }

            res.json({ success: true });
          });
        }
      );
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};
