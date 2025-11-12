const rockedService = require("../services/rockedService.js")


const videoDetailsHandler = async (req, res) => {

    let { videoId } = req.params;

    let { videoDetails } = await rockedService.videoDetailsService({ videoId });
    return res.status(200).json({
        status: 200,
        message: "video details fetched",
        data: videoDetails
    })
}

const videoWatchedHandler = async (req, res) => {
    try {
        let { videoId } = req.params;
        let userEmail = req.headers['x-user-email'];
        let { result } = await rockedService.videoWatchedService({ videoId, userEmail });
        return res.status(200).json({
            status: 200,
            message: "video submission successful",

        })
    } catch (err) {
        return res.status(500).json({
            status: 500,
            message: "failed to submit wathced video",
            error: err
        })
    }

}



const leaderBoardHandler = async (req, res) => {

    let { limit, offset, name, gender, department } = req.query;

    let { totalRecords, result } = await rockedService.leaderboardService({ limit, offset, name, gender, department });
    return res.status(200).json({
        status: 200,
        message: "video details fetched",
        data: {
            totalCount: totalRecords,
            records: result
        }
    })
}


module.exports = { videoDetailsHandler, videoWatchedHandler, leaderBoardHandler };