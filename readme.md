# SacLAB Website

## Getting started

### Installation on Windows

#### Cloning the project :

First, clone the project on your laptop:
```sh
git clone https://gitlab.isae-supaero.fr/saclab/website/students/2024-ali-web.git
```

Place yourself in the correct directory
```sh
cd 2024-ali-web/
```

#### Install all the required. To view the website locally, you need to set up a local server.
Installing Dependencies
Install Homebrew (if not already installed):

```sh
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Install Python using Homebrew:

```sh
brew install python
```

#### Start the local server:

```sh
python3 -m http.server 8000
```

or

```sh
python -m http.server 8000
```

#### Open your browser and navigate to:

```sh
http://localhost:8000
```

## Project Structure
Here is the folder structure:
- `content/`: This folder contains all the HTML files and content for different sections of the website.
- `assets/`: This folder includes all the static assets such as CSS files, JavaScript files, images, and fonts used  throughout the website.
- `forms/`: This folder holds the HTML forms for user interactions such as sign-up and sign-in pages.

