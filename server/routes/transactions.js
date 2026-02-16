const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');

// Transfer Money
router.post('/transfer', auth, async (req, res) => {
    const { accountNumber, amount, description } = req.body;

    if (!accountNumber || !amount) {
        return res.status(400).json({ msg: 'Please enter account number and amount' });
    }

    if (amount <= 0) {
        return res.status(400).json({ msg: 'Amount must be greater than 0' });
    }

    try {
        const sender = await User.findById(req.user.id);
        const receiver = await User.findOne({ accountNumber });

        if (!receiver) {
            return res.status(400).json({ msg: 'Receiver account not found' });
        }

        if (sender.accountNumber === accountNumber) {
            return res.status(400).json({ msg: 'Cannot transfer to self' });
        }

        if (sender.balance < amount) {
            return res.status(400).json({ msg: 'Insufficient balance' });
        }

        // Perform Transaction
        sender.balance -= Number(amount);
        receiver.balance += Number(amount);

        await sender.save();
        await receiver.save();

        // Create Transaction Records
        const senderTransaction = new Transaction({
            user: sender.id,
            type: 'transfer',
            amount: -amount,
            relatedUser: receiver.id,
            description: description || `Transfer to ${receiver.name}`
        });

        const receiverTransaction = new Transaction({
            user: receiver.id,
            type: 'transfer',
            amount: amount,
            relatedUser: sender.id,
            description: description || `Transfer from ${sender.name}`
        });

        await senderTransaction.save();
        await receiverTransaction.save();

        res.json({ msg: 'Transfer successful', balance: sender.balance });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get Transaction History
router.get('/history', auth, async (req, res) => {
    try {
        const transactions = await Transaction.find({ user: req.user.id })
            .sort({ date: -1 })
            .populate('relatedUser', 'name accountNumber');
        res.json(transactions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
