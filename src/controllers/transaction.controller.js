const transactionModel = require("../models/transaction.model");
const ledgerModel = require("../models/ledger.model");
const accountModel = require("../models/account.model");
const emailService = require("../services/email.service");

async function createTransaction(req, res) {

    try {

        const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

        // Validate request
        if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Prevent self transfer
        if (fromAccount === toAccount) {
            return res.status(400).json({
                message: "Cannot transfer to same account"
            });
        }

        // Find accounts
        const senderAccount = await accountModel.findById(fromAccount);
        const receiverAccount = await accountModel.findById(toAccount);

        if (!senderAccount || !receiverAccount) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        // Check account status
        if (
            senderAccount.status !== "Active" ||
            receiverAccount.status !== "Active"
        ) {
            return res.status(400).json({
                message: "Both accounts must be active"
            });
        }

        // Check duplicate transaction
        const existingTransaction = await transactionModel.findOne({
            idempotencyKey
        });

        if (existingTransaction) {
            return res.status(200).json({
                message: "Transaction already processed",
                transaction: existingTransaction
            });
        }

        // Check balance
        const balance = await senderAccount.getBalance();

        if (balance < amount) {
            return res.status(400).json({
                message: `Insufficient balance. Current balance is ${balance}`
            });
        }

        // Create pending transaction
        const transaction = await transactionModel.create({
            fromAccount,
            toAccount,
            amount,
            idempotencyKey,
            status: "pending"
        });

        // Debit sender
        await ledgerModel.create({
            account: fromAccount,
            amount,
            transaction: transaction._id,
            type: "DEBIT"
        });

        // Credit receiver
        await ledgerModel.create({
            account: toAccount,
            amount,
            transaction: transaction._id,
            type: "CREDIT"
        });

        // Update transaction status
        transaction.status = "completed";

        await transaction.save();

        // Send email
        await emailService.sendTransactionEmail(
            req.user.email,
            req.user.name,
            amount,
            toAccount
        );

        return res.status(201).json({
            message: "Transaction completed successfully",
            transaction
        });

    } catch (error) {

        console.log("TRANSACTION ERROR =>", error);

        return res.status(500).json({
            message: "Transaction failed",
            error: error.message
        });

    }
}

async function createInitialFundsTransaction(req, res) {

    try {

        const { toAccount, amount, idempotencyKey } = req.body;

        if (!toAccount || !amount || !idempotencyKey) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const account = await accountModel.findById(toAccount);

        if (!account) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        // Create transaction
        const transaction = await transactionModel.create({
            fromAccount: null,
            toAccount,
            amount,
            idempotencyKey,
            status: "pending"
        });

        // Credit only
        await ledgerModel.create({
            account: toAccount,
            amount,
            transaction: transaction._id,
            type: "CREDIT"
        });

        // Complete transaction
        transaction.status = "completed";

        await transaction.save();

        return res.status(201).json({
            message: "Initial funds added successfully",
            transaction
        });

    } catch (error) {

        console.log("INITIAL FUND ERROR =>", error);

        return res.status(500).json({
            message: "Initial fund transaction failed",
            error: error.message
        });

    }
}

module.exports = {
    createTransaction,
    createInitialFundsTransaction
};