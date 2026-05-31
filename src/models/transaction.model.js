const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        default: null,
        index: true
    },

    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "toAccount is required"],
        index: true
    },

    status: {
        type: String,
        enum: {
            values: ["pending", "completed", "failed", "reversed"],
            message: "Transaction status must be either pending, completed, failed or reversed"
        },
        default: "pending"
    },

    amount: {
        type: Number,
        required:[true, "amount is required"],
        min:[0,"amount must be greater than or equal to 0"]
    },

    idempotencyKey:{
        type: String,
        required: [true,"idempotencyKey is required"],
        unique: true
    }

}, {
    timestamps:true
});

const transactionModel=mongoose.model("transaction", transactionSchema);

module.exports=transactionModel;