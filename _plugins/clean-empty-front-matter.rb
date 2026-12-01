# frozen_string_literal: true

# The site editor (admin/) can save optional fields as empty values, e.g.
#   image: { path: "", alt: "" }   or   description: ""
# Chirpy treats any `image` as present and would render a broken <img>, and an
# empty description would replace the automatic excerpt. Drop such values
# before the theme renders anything.

Jekyll::Hooks.register :site, :post_read do |site|
  site.posts.docs.each do |post|
    data = post.data
    image = data['image']

    blank_image =
      image.nil? ||
      (image.is_a?(String) && image.strip.empty?) ||
      (image.is_a?(Hash) && image['path'].to_s.strip.empty?)
    data.delete('image') if data.key?('image') && blank_image

    data.delete('description') if data['description'].is_a?(String) && data['description'].strip.empty?
  end
end
