// src/routes/github.routes.js
// This file defines all the API endpoints (URLs).
// It calls the service functions and sends back responses.

const express = require("express");
const router = express.Router();
const githubService = require("../services/github.service");

// GET /repos/:username
// Example: GET /repos/torvalds
// Returns all public repos for that GitHub user
router.get("/repos/:username", async (req, res) => {
  try {
    const { username } = req.params; // extract "torvalds" from the URL
    const repos = await githubService.getRepos(username);
    res.json({ username, repos });
  } catch (error) {
    // If GitHub returns an error (user not found, bad token, etc.), forward it
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.message || "Something went wrong",
    });
  }
});

// GET /list-issues/:owner/:repo
// Example: GET /list-issues/microsoft/vscode
router.get("/list-issues/:owner/:repo", async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const issues = await githubService.listIssues(owner, repo);
    res.json({ repo: `${owner}/${repo}`, issues });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.message || "Something went wrong",
    });
  }
});

// POST /create-issue
// Body: { "owner": "...", "repo": "...", "title": "...", "body": "..." }
router.post("/create-issue", async (req, res) => {
  try {
    const { owner, repo, title, body } = req.body;

    // Basic validation — title is required
    if (!owner || !repo || !title) {
      return res
        .status(400)
        .json({ error: "owner, repo, and title are required" });
    }

    const issue = await githubService.createIssue(
      owner,
      repo,
      title,
      body || "",
    );
    res.status(201).json({ message: "Issue created successfully", issue });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.message || "Something went wrong",
    });
  }
});

// GET /commits/:owner/:repo
// Example: GET /commits/facebook/react
router.get("/commits/:owner/:repo", async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const commits = await githubService.getCommits(owner, repo);
    res.json({ repo: `${owner}/${repo}`, commits });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.message || "Something went wrong",
    });
  }
});

module.exports = router;
