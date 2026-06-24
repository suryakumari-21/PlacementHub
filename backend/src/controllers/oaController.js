const pool = require("../config/db");

const addOA = async (req, res) => {
  try {
    const {
      user_id,
      company,
      score,
      status,
      oa_date
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO oa_tracker
      (user_id, company, score, status, oa_date)
      VALUES($1,$2,$3,$4,$5)
      RETURNING *
      `,
      [
        user_id,
        company,
        score,
        status,
        oa_date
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

const getOAs = async (req, res) => {
  try {

    const userId = req.query.userId;

    const result = await pool.query(
      `
      SELECT *
      FROM oa_tracker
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

const deleteOA = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM oa_tracker WHERE id=$1",
      [id]
    );

    res.json({
      message: "OA Deleted"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  addOA,
  getOAs,
  deleteOA
};