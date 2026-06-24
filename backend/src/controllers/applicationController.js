const pool = require("../config/db");

const addApplication = async (req, res) => {
  try {
    const {
      user_id,
      company_name,
      role,
      status,
      applied_date
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO applications
      (user_id, company_name, role, status, applied_date)
      VALUES($1,$2,$3,$4,$5)
      RETURNING *
      `,
      [
        user_id,
        company_name,
        role,
        status,
        applied_date
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

const getApplications = async (req, res) => {
  try {

    const userId = req.query.userId;

    const result = await pool.query(
      `
      SELECT *
      FROM applications
      WHERE user_id = $1
      ORDER BY id DESC
      `,
      [userId]
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
};

const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM applications WHERE id=$1",
      [id]
    );

    res.json({
      message: "Application Deleted"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  addApplication,
  getApplications,
  deleteApplication
};