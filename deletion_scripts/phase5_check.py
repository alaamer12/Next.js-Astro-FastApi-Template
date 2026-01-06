import os

def search_imports():
    patterns = [
        "@kit/ui/marketing",
        "oauth-providers",
        "supabase",
        "packages/ui/src/makerkit/marketing" # Also check relative
    ]
    
    print("Searching for broken imports...")
    count = 0
    for root, dirs, files in os.walk("."):
        if "node_modules" in dirs: dirs.remove("node_modules")
        if ".git" in dirs: dirs.remove(".git")
        
        for file in files:
            if file.endswith(".tsx") or file.endswith(".ts"):
                path = os.path.join(root, file)
                try:
                    with open(path, 'r', encoding='utf-8') as f:
                        content = f.read()
                        for p in patterns:
                            if p in content:
                                print(f"Found '{p}' in {path}")
                                count += 1
                                break
                except:
                    pass
    print(f"Total files with broken imports found: {count}")

if __name__ == "__main__":
    search_imports()
