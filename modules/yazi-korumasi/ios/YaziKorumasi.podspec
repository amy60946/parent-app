Pod::Spec.new do |s|
  s.name           = 'YaziKorumasi'
  s.version        = '1.0.0'
  s.summary        = 'React Native yaması: hızlı yazarken harf kaybı (react-native#58904)'
  s.author         = 'Leikki'
  s.homepage       = 'https://leikki.com.tr'
  s.license        = 'MIT'
  s.platforms      = { :ios => '16.4' }
  s.source         = { :path => '.' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files   = '*.{h,m}'
end
