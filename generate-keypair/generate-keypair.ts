import { Keypair } from "@solana/web3.js";
import fs from "fs";

const keypair = Keypair.generate();

// In public
console.log("Public key:", keypair.publicKey.toBase58());

// Lưu secret vào file (chỉ làm 1 lần, sau đó di chuyển chuỗi vào .env)
const secretArray = JSON.stringify(Array.from(keypair.secretKey));
fs.writeFileSync("secret.json", secretArray);
console.log("Saved secret to secret.json (do NOT commit this file)");
