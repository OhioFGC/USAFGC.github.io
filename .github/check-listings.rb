# Only check the data format. Community sites can block automated requests.
require 'yaml'
require 'uri'

platforms = YAML.safe_load_file('_data/platforms.yml').keys
codes = []
Dir['_data/states/*.yml'].each do |file|
  state = YAML.safe_load_file(file)
  code = state['code']
  abort "#{file}: missing state name" if state['name'].to_s.strip.empty?
  abort "#{file}: invalid or duplicate code" unless code.to_s.match?(/\A[A-Z]{2}\z/) && !codes.include?(code)
  codes << code
  abort "#{file}: use a list under communities, or [] for none" unless state['communities'].is_a?(Array)

  state['communities'].each_with_index do |group, index|
    label = "#{file}, community #{index + 1}"
    abort "#{label}: missing name" unless group.is_a?(Hash) && !group['name'].to_s.strip.empty?
    unknown = group.keys - platforms - %w[name description]
    abort "#{label}: unrecognized fields: #{unknown.join(', ')}" unless unknown.empty?
    links = group.slice(*platforms)
    abort "#{label}: add at least one link" if links.empty?
    links.each do |key, value|
      uri = URI.parse(value.to_s) rescue nil
      unless uri.is_a?(URI::HTTP) && uri.host && !uri.userinfo
        abort "#{label}: #{key} needs a complete public URL starting with https:// or http://"
      end
    end
  end
end
abort 'Expected all 50 states, DC and Puerto Rico' unless codes.size == 52
puts "Checked #{codes.size} regions."
