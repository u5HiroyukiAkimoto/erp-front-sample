#!/bin/bash

# GitHub CLI を使ってラベルを作成するスクリプト
# 使用方法: ./setup-labels.sh

set -e

# 色の定義
BLUE="0052CC"
GREEN="0E8A16"  
YELLOW="FBCA04"
RED="D73A49"
PURPLE="5319E7"
ORANGE="FF8C00"
GRAY="6A737D"

echo "Setting up labels for ERP Auto Label workflow..."

# ドメイン別ラベル（青系）
gh label create "administrators" --description "Changes related to administrators functionality" --color $BLUE --force
gh label create "auth" --description "Changes related to authentication" --color $BLUE --force
gh label create "departments" --description "Changes related to departments functionality" --color $BLUE --force
gh label create "employees" --description "Changes related to employees functionality" --color $BLUE --force
gh label create "engineers" --description "Changes related to engineers functionality" --color $BLUE --force
gh label create "industries" --description "Changes related to industries functionality" --color $BLUE --force
gh label create "orders" --description "Changes related to orders functionality" --color $BLUE --force
gh label create "projects" --description "Changes related to projects functionality" --color $BLUE --force
gh label create "reports" --description "Changes related to reports functionality" --color $BLUE --force
gh label create "roles" --description "Changes related to roles functionality" --color $BLUE --force
gh label create "stock-imports" --description "Changes related to stock imports functionality" --color $BLUE --force
gh label create "suppliers" --description "Changes related to suppliers functionality" --color $BLUE --force
gh label create "transactions" --description "Changes related to transactions functionality" --color $BLUE --force

# 技術的分類ラベル（緑系）
gh label create "components" --description "Changes to Vue components" --color $GREEN --force
gh label create "composables" --description "Changes to composables" --color $GREEN --force
gh label create "stores" --description "Changes to Pinia stores" --color $GREEN --force
gh label create "pages" --description "Changes to pages" --color $GREEN --force
gh label create "middleware" --description "Changes to middleware" --color $GREEN --force
gh label create "layouts" --description "Changes to layouts" --color $GREEN --force

# その他のラベル
gh label create "tests" --description "Changes to tests" --color $YELLOW --force
gh label create "config" --description "Configuration changes" --color $ORANGE --force
gh label create "documentation" --description "Documentation changes" --color $GRAY --force
gh label create "ci/cd" --description "CI/CD workflow changes" --color $PURPLE --force

# サイズ別ラベル（赤系グラデーション）
gh label create "size/small" --description "Small changes (< 100 lines)" --color $GREEN --force
gh label create "size/medium" --description "Medium changes (100-500 lines)" --color $YELLOW --force
gh label create "size/large" --description "Large changes (> 500 lines)" --color $RED --force

echo "✅ All labels have been created successfully!"
echo ""
echo "Next steps:"
echo "1. Commit and push the erp-auto-label.yml workflow"
echo "2. Create a new PR to test the auto-labeling functionality"
