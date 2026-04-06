// src/services/github.service.js
// This file handles ALL communication with the GitHub API.
// We keep it separate so routes stay clean and this logic is reusable.

const axios = require("axios");

// axios instance — like a pre-configured fetch with base URL + headers
// Every request made with this instance automatically sends your token
const githubAPI = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
  },
});

// Fetch all public repos for a GitHub username
const getRepos = async (username) => {
  const response = await githubAPI.get(`/users/${username}/repos`);
  // We don't return the full response (it's huge!) — just the useful fields
  return response.data.map((repo) => ({
    name: repo.name,
    url: repo.html_url,
    stars: repo.stargazers_count,
    description: repo.description,
  }));
};

// List open issues in a repo
const listIssues = async (owner, repo) => {
  const response = await githubAPI.get(`/repos/${owner}/${repo}/issues`);
  return response.data.map((issue) => ({
    id: issue.number,
    title: issue.title,
    state: issue.state,
    url: issue.html_url,
  }));
};

// Create a new issue in a repo
const createIssue = async (owner, repo, title, body) => {
  const response = await githubAPI.post(`/repos/${owner}/${repo}/issues`, {
    title,
    body,
  });
  return {
    id: response.data.number,
    title: response.data.title,
    url: response.data.html_url,
  };
};

// Get recent commits from a repo
const getCommits = async (owner, repo) => {
  const response = await githubAPI.get(`/repos/${owner}/${repo}/commits`);
  // Only return last 10 commits with useful fields
  return response.data.slice(0, 10).map((c) => ({
    sha: c.sha.slice(0, 7), // short SHA like "a3f92c1"
    message: c.commit.message,
    author: c.commit.author.name,
    date: c.commit.author.date,
  }));
};

module.exports = { getRepos, listIssues, createIssue, getCommits };
