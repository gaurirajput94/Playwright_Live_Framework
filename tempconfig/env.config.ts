import * as dotenv from "dotenv";
import * as path from 'path';

//Jenkins local will set NODE_ENV
const envName= process.env.ENV || 'dev';

//Load env file from project root(tempconfig folder)
dotenv.config({
    path: path.resolve(process.cwd(), "tempconfig",`.env.${envName}`),
});

export interface EnvironmentConfig {
baseURL : string;
env : string;
retries : number;
}

export const config: EnvironmentConfig = {
    env :envName,
    baseURL: process.env.BASE_URL || 'https://www.camposcoffee.com/',
    retries: Number(process.env.RETRIES ?? 0),
};

