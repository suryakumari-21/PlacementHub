const pool = require("../config/db");

const addProblem = async (req, res) => {
  try {
    const {
  user_id,
  platform,
  problem_name,
  difficulty,
  status,
  topic
} = req.body;
console.log(req.body);
    const result = await pool.query(
      `
      INSERT INTO dsa_progress
      (user_id, platform, problem_name, difficulty, status, topic)
      VALUES($1,$2,$3,$4,$5,$6)
      RETURNING *
      `,
      [
        user_id,
        platform,
        problem_name,
        difficulty,
        status,
        topic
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

const getProblems = async (
  req,
  res
) => {
  try {

    const userId =
      req.query.userId;

    const result =
      await pool.query(
        `
        SELECT *
        FROM dsa_progress
        WHERE user_id = $1
        ORDER BY id DESC
        `,
        [userId]
      );

    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};
const deleteProblem = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM dsa_progress WHERE id=$1",
      [id]
    );

    res.json({
      message: "Problem deleted"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  addProblem,
  getProblems,
  deleteProblem
};