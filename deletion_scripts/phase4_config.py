import json
import os
import re

def update_ui_package_json():
    path = "packages/ui/package.json"
    if not os.path.exists(path): return

    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    exports = data.get('exports', {})
    
    # List of keys to remove (based on components deleted)
    to_remove = [
        "./accordion", "./calendar", "./command", "./navigation-menu",
        "./breadcrumb", "./collapsible", "./scroll-area", "./skeleton",
        "./switch", "./textarea", "./input-otp",
        "./cookie-banner", "./language-selector", "./version-updater",
        "./multi-step-form", "./stepper", "./app-breadcrumbs", "./sidebar",
        "./marketing"
    ]
    
    for key in to_remove:
        if key in exports:
            print(f"Removing export: {key}")
            del exports[key]
    
    data['exports'] = exports
    
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)
        f.write('\n')
    print("Updated packages/ui/package.json exports.")

def update_next_config():
    path = "apps/web/next.config.ts"
    if not os.path.exists(path): return

    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Remove Supabase config in getRemotePatterns
    # pattern: if (SUPABASE_URL) { ... }
    # Since we can't reliably use regex for all cases, we target the specific block structure seen
    # Structure:
    #   if (SUPABASE_URL) {
    #     const hostname = new URL(SUPABASE_URL).hostname;
    #     remotePatterns.push({
    #       protocol: 'https',
    #       hostname,
    #     });
    #   }
    
    # We will try a flexible regex but tailored to this file content.
    pattern = r'\s*if\s*\(SUPABASE_URL\)\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\s*'
    
    new_content, count = re.subn(
        pattern, 
        '\n\n  // Supabase config removed\n  ', 
        content, 
        flags=re.DOTALL
    )
    
    if count > 0:
        print("Removed Supabase URL config from next.config.ts")
    else:
        print("Warning: Supabase URL config not found or regex mismatch in next.config.ts")
        
    with open(path, 'w', encoding='utf-8') as f:
        f.write(new_content)

def update_env():
    # apps/web/.env
    path = "apps/web/.env"
    if not os.path.exists(path):
        print("apps/web/.env not found")
        return

    with open(path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    # Keys to remove
    keys_to_remove = [
        "GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET",
        "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY"
    ]
    
    new_lines = []
    removed_count = 0
    for line in lines:
        if any(line.strip().startswith(key + "=") for key in keys_to_remove):
            print(f"Removing env var: {line.strip()}")
            removed_count += 1
            continue
        new_lines.append(line)
        
    with open(path, 'w', encoding='utf-8') as f:
        f.writelines(new_lines)
    print(f"Updated apps/web/.env (Removed {removed_count} lines)")

def main():
    print("--- Phase 4: Update Configuration ---")
    update_ui_package_json()
    update_next_config()
    update_env()
    
    print("Committing Changes...")
    os.system("git add apps/web/.env apps/web/next.config.ts packages/ui/package.json")
    os.system('git commit -m "chore: update configuration for MVP"')

if __name__ == "__main__":
    main()
