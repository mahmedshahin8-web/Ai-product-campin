with open('src/index.css', 'r') as f:
    content = f.read()

if 'Cairo' not in content:
    content = "@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');\n" + content
    content = content.replace('--font-sans: "Inter"', '--font-sans: "Cairo", "Inter"')
    with open('src/index.css', 'w') as f:
        f.write(content)
