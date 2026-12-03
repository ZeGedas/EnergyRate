namespace EnergyRate.Utils
{
    public static class ImageUrlValidator
    {
        public static bool IsValid(string? imageUrl)
        {
            if (string.IsNullOrWhiteSpace(imageUrl))
            {
                return true;
            }

            return imageUrl.Length <= 2048 &&
                   Uri.TryCreate(
                       imageUrl.Trim(),
                       UriKind.Absolute,
                       out var uri
                   ) &&
                   uri.Scheme == Uri.UriSchemeHttps &&
                   !string.IsNullOrWhiteSpace(uri.Host);
        }

        public static string? Normalize(string? imageUrl)
        {
            return string.IsNullOrWhiteSpace(imageUrl)
                ? null
                : imageUrl.Trim();
        }
    }
}