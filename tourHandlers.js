const Tour = require("./tourLib");

const getAllTours = (req, res) => {
    const tours=Tour.getAll()
    res.json(tours);
};

const createTour = (req, res) => {
    const {name, info, image, price} = req.body;

    const newtour = Tour.addOne(name, info, image, price);

    if (newtour){
        res.json(newtour);
    } else {
        res.status(500).json({ message: "Failed to create tour"});
    }
};

const getTourById = (req, res) => {
    const TourId = req.params.tourId;
    const tour = Tour.findById(TourId)
    if (tour) {
        res.json(tour);
    } else {
        res.status(404).json({message : "Tour not found"})
    }
};

const updateTour = (req, res) => {
    const TourId = req.params.tourId;
    const {name, info, image, price} = req.body;

    const updatedtour = Tour.updateOneById(TourId,{name, info, image, price});

    if (updatedtour) {
        res.json(updatedtour)
    } else {
        res.status(404).json({ message: "Tour not found"});
    }
};

const deleteTour = (req, res) => {
    const TourId = req.params.tourId

    const isDeleted = Tour.deleteOneById(TourId);

    if (isDeleted) {
        res.json({message : "Tour deleted successfully"});
    } else {
        res.status(404).json({message:"tour not found"})
    }
};

module.exports = {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
};