using System.Text.RegularExpressions;

namespace EnergyRate.Utils
{
    public static class ImageSettingsValidator
    {
        public static bool IsValid(
            double scale,
            double offsetX,
            double offsetY,
            string? background
        )
        {
            return double.IsFinite(scale) &&
                   double.IsFinite(offsetX) &&
                   double.IsFinite(offsetY) &&
                   scale >= 0.5 &&
                   scale <= 3.0 &&
                   offsetX >= -100 &&
                   offsetX <= 100 &&
                   offsetY >= -100 &&
                   offsetY <= 100 &&
                   background != null &&
                   Regex.IsMatch(
                       background,
                       @"\A#[0-9a-fA-F]{6}\z"
                   );
        }
    }
}