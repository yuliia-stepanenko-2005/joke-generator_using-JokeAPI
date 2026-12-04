import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const baseURL = "https://v2.jokeapi.dev";
const categories = ["Programming", "Misc", "Pun", "Spooky", "Christmas"];
const params = {
    blacklistFlags: "nsfw,religious,racist",
    idRange: "0-100"
};

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.get("/", (req, res) => {
    res.render("index.ejs");
})
app.post("/joke", async(req, res)=>{
    try{
        const response = await axios.get(baseURL + "/joke/" + req.body.category, {params: params});
        res.render("joke.ejs", {name: req.body.name, joke: response.data.joke, category: req.body.category});
    }catch (err){
        console.error(err);
    }
})

app.listen(port, () => {
    console.log("Server started on port " + port);
})