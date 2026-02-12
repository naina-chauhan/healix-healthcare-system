import Bill from '../models/Bill.js';

export const getAllBills = async (req, res) => {
  try {
    const query = {};
    if (req.user.role === 'patient') {
      const patient = await Patient.findOne({ user: req.user.id });
      query.patient = patient._id;
    }

    const bills = await Bill.find(query)
      .populate('patient')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, count: bills.length, data: bills });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id).populate('patient');
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.json({ success: true, data: bill });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createBill = async (req, res) => {
  try {
    const bill = await Bill.create(req.body);
    res.status(201).json({ success: true, data: bill });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.json({ success: true, data: bill });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.json({ success: true, message: 'Bill deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
