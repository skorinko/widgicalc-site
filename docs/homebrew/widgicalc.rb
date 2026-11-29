cask "widgicalc" do
  version "1.1.0,23"
  sha256 "a2ec7095ada80d409e15cda298e25ed38944e9ac1924b972e84a9aa64e3065b9"

  url "https://downloads.widgicalc.app/WidgiCalc-#{version.csv.first}-#{version.csv.second}.dmg"
  name "WidgiCalc"
  desc "Calculator that works inside a desktop widget, the menu bar and a window"
  homepage "https://widgicalc.app/"

  livecheck do
    url "https://widgicalc.app/appcast.xml"
    strategy :sparkle
  end

  auto_updates true
  depends_on macos: :sequoia

  app "WidgiCalc.app"

  zap trash: [
    "~/Library/Containers/ai.skorinko.calcwidget",
    "~/Library/Containers/ai.skorinko.calcwidget.Widget",
    "~/Library/Group Containers/82549G4XPG.ai.skorinko.calcwidget",
  ]
end
