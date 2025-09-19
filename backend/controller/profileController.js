const Profile = require('../models/Profile');
exports.createOrReplaceProfile = async (req, res) => {
try {
const { email } = req.body;
if (!email) return res.status(400).json({ error: 'email required' });
const docs = await Profile.find().limit(10);
res.json(docs);
} catch (err) { res.status(500).json({ error: err.message }); }
};


exports.updateProfile = async (req, res) => {
try {
const { email } = req.body;
if (!email) return res.status(400).json({ error: 'email required for update' });
const doc = await Profile.findOneAndUpdate({ email }, { $set: req.body }, { new: true });
res.json(doc);
} catch (err) { res.status(500).json({ error: err.message }); }
};


exports.deleteProfile = async (req, res) => {
try {
const email = req.query.email;
if (!email) return res.status(400).json({ error: 'email query required' });
await Profile.deleteOne({ email });
res.json({ ok: true });
} catch (err) { res.status(500).json({ error: err.message }); }
};


exports.getProjectsBySkill = async (req, res) => {
try {
const skill = req.query.skill;
if (!skill) return res.status(400).json({ error: 'skill query required' });
// find profiles that include the skill, then return projects where projects.description or title includes the skill OR the owner has the skill
const profiles = await Profile.find({ skills: skill });
const projects = profiles.flatMap(p => p.projects || []);
res.json(projects);
} catch (err) { res.status(500).json({ error: err.message }); }
};


exports.getTopSkills = async (req, res) => {
try {
const agg = await Profile.aggregate([
{ $unwind: '$skills' },
{ $group: { _id: '$skills', count: { $sum: 1 } } },
{ $sort: { count: -1 } },
{ $limit: 10 }
]);
res.json(agg);
} catch (err) { res.status(500).json({ error: err.message }); }
};


exports.search = async (req, res) => {
try {
const q = req.query.q;
if (!q) return res.status(400).json({ error: 'q required' });
const docs = await Profile.find({ $text: { $search: q } }, { score: { $meta: 'textScore' } }).sort({ score: { $meta: 'textScore' } }).limit(20);
res.json(docs);
} catch (err) { res.status(500).json({ error: err.message }); }
};