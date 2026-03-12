require("dotenv").config();
import express from "express";
import mongoose from "mongoose"
import cors from "cors"
import cookieParser from "cookieParser"

const app = express()
app.use(cors())
