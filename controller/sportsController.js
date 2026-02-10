import fs, { stat } from "fs";
import sql from "../data/database.js";

const db = JSON.parse(fs.readFileSync("./data/db.json"));

// POST NEW SPORT

export const postSport = (req, res) => {
  // ASIGN ID TO DATA
  let index = 1;
  for (let key in db) {
    db[key].id = index++;
  }

  const obj = { id: index, ...req.body, players: [] };
  // UPLOAD DATA
  db.push(obj);
  try {
    fs.writeFileSync("./data/db.json", JSON.stringify(db));
    res.status(201).json({
      status: "success",
      data: obj,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: "Error writing file" + " " + err.message,
    });
  }
};

// Get all sports
export const getAllSports = async (req, res) => {
  try {
    const sports = await sql`
      SELECT * FROM "Sports"
    `;

    if (sports.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: 'No sports found',
      });
    }

    res.status(200).json({
      status: 'success',
      requestTime: req.requestTime,
      data: sports,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: 'fail',
      message: err.message,
    });
  }
};


//get sport by id

export const getTourById = (req, res) => {
  const { id } = req.params;

  const sport = db.find((sport) => sport.id == id);

  if (!sport) {
    res.status(404).json({
      status: "fail",
      message: "Invalid sport ID",
    });
    return;
  }
  res.status(200).json({
    status: "success",
    message: sport,
  });
};

// delete sport by id
export const deleteSport = (req, res) => {
  const { id } = req.params;

  // find index instead of filter
  const index = db.findIndex((sport) => sport.id == id);

  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Invalid sport ID",
    });
  }

  // remove the sport
  db.splice(index, 1);

  try {
    fs.writeFileSync("./data/db.json", JSON.stringify(db, null, 2));

    res.status(200).json({
      status: "success",
      message: "Successfully deleted",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

//UPDATE

export const updateSports = (req, res) => {
  const { id } = req.params;
  const newSportData = req.body;

  const sport = db.find((sport) => sport.id != id);
  if (sport) {
    res.status(404).json({
      status: "fail",
      message: "Invalid ID"
    });
    return;
  }

  const sportsFilt = db.filter((sport) => sport.id != id);
  const newSport = { ...sport, ...newSportData };

  sportsFilt.push(newSport);

  try {
    fs.writeFileSync("./data/db.json", JSON.stringify(sportsFilt));
    res.status(201).json({
      status: "success",
      data: newSport,
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: "Error writing file" + err.message,
    });
  }

  res.status(200).json({
    status: "success",
    data: newSport,
  });
};
