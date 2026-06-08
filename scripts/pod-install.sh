#!/bin/bash
cd "$(dirname "$0")/../ios"
GEM_HOME=/Users/apple/.rvm/gems/ruby-3.1.0 \
GEM_PATH=/Users/apple/.rvm/gems/ruby-3.1.0:/Users/apple/.rvm/rubies/ruby-3.1.0/lib/ruby/gems/3.1.0 \
/Users/apple/.rvm/rubies/ruby-3.1.0/bin/ruby -S pod install "$@"
