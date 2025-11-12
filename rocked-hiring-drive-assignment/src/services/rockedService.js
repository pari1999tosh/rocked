const db = require('../../db.js')

const videoDetailsService = async ({ videoId }) => {
    try {
        console.log("reached here=======")
        // let videoDetails = await db.runQuery(`
        // SELECT v.title as title, 
        // v.description as description,
        // v.url as url
        // FROM videos v WHERE id = ${videoId}`);

        let videoDetails = await db.runQuery(`

        SELECT * FROM users`);




        return { videoDetails };
    } catch (err) {
        throw new Error(err)
    }
}

const videoWatchedService = async ({ videoId, userEmail }) => {

    //find the user by email and then update star field
    //create entry in history tabel
    /*
      id -au,not null
      user_id (F.K)
      video_id (F.K)
      createTime
  
    */
    console.log("submit api is called==================")
    //const t = await db.transaction();
    console.log("reached here===========")
    //try {
    // Then, we do some calls passing this transaction as an option:

    let d1 = await db.runQuery(`
        UPDATE user u
        set u.stars = u.stars + 20
        WHERE u.email  = ${userEmail}`);


    console.log("d1==============".d1)


    let d2 = await db.runQuery(`
        INSERT INTO wh (user_id, video_id)
        VALUES (${userId}, ${videoId});

        `)

    // If the execution reaches this line, no errors were thrown.
    // We commit the transaction.
    console.log("transaction commited=====")
    //await t.commit();
    // } catch (error) {
    //     // If the execution reaches this line, an error was thrown.
    //     // We rollback the transaction.
    //     console.log("roll backcing")
    //     await t.rollback();
    //     throw new Error("error in submitting video", err)

    // }

}

const leaderboardService = async ({ limit, offset, name, gender, department }) => {
    //CTE for rank
    try {
        let totalRecords = db.runQuery(`
        SELECT count(id)
        ROW_NUMBER() OVER (ORDER BY u,stars DESC) AS rank
        FROM users u
        WHERE ${name ? u.name : ``} AND ${gender ? u.gender : ``} AND ${department ? u.department : ``}
        limit = ${limit} AND offset = ${offset}
        `)


        let result = db.runQuery(`
            SELECT u.email, u. name, 
            ROW_NUMBER() OVER (ORDER BY u,stars DESC) AS rank
            FROM users u
            WHERE ${name ? u.name : ``} AND ${gender ? u.gender : ``} AND ${department ? u.department : ``}
            limit = ${limit} AND offset = ${offset}
            `)

        return {
            totalRecords: totalRecords,
            result: result
        };
    } catch (err) {
        console.log("error=====", err)
        throw new Error(err)
    }
}



// CREATE TABLE users(
//         id INT PRIMARY KEY     NOT NULL,
//         name           TEXT    NOT NULL,
//         email            INT     NOT NULL,
//         department        CHAR(50),
//         enabled         INT NOT NULL,
//         gender          CHAR(10) NOT NULL ,
//         stars           INT NOT NULL
//      );



module.exports = { videoDetailsService, videoWatchedService, leaderboardService };

