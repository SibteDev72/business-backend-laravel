#!/bin/sh

# Recreate config file with environment variables
cat <<EOF > /usr/share/nginx/html/env-config.js
window.ENV = {
  VITE_API_BASE_URL: "${VITE_API_BASE_URL}"
};
EOF

# Replace __VITE_API_BASE_URL__ placeholder in built files if needed
find /usr/share/nginx/html -type f -name "*.js" -exec sed -i "s|__VITE_API_BASE_URL__|${VITE_API_BASE_URL}|g" {} +
