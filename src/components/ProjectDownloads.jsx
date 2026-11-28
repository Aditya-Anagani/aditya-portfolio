import { motion } from "motion/react";
import {
  Download,
  ExternalLink,
  FileArchive,
  Code2,
  HardDriveDownload,
} from "lucide-react";
import { downloadsByProject } from "../data/downloads";

function isValidHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function ProjectDownloads({ project }) {
  const distribution = downloadsByProject[project.slug] ?? { builds: [] };
  const builds = Array.isArray(distribution.builds)
    ? distribution.builds
    : [];

  const itchUrl = isValidHttpUrl(project.itchUrl) ? project.itchUrl : "";
  const sourceUrl = isValidHttpUrl(project.sourceUrl)
    ? project.sourceUrl
    : "";

  return (
    <section className="downloads-section" aria-labelledby="downloads-title">
      <div className="downloads-heading">
        <div>
          <p className="eyebrow">GET THE BUILD</p>
          <h2 id="downloads-title">
            Take it for a <span>spin.</span>
          </h2>
          <p className="downloads-description">
            Downloadable builds will appear here when they are packaged,
            uploaded and tested. Smaller releases can be published through
            itch.io; larger archives can use Cloudflare R2.
          </p>
        </div>

        <div className="distribution-mark" aria-hidden="true">
          <HardDriveDownload size={29} />
          <span>BUILD DISTRIBUTION</span>
        </div>
      </div>

      <div className="build-list">
        {builds.length > 0 ? (
          builds.map((build, index) => {
            const downloadUrl = isValidHttpUrl(build.downloadUrl)
              ? build.downloadUrl
              : "";

            return (
              <motion.article
                className="build-card"
                key={build.id || `${project.slug}-build-${index}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <div className="build-card-main">
                  <div className="build-icon">
                    <FileArchive size={22} />
                  </div>

                  <div className="build-title-group">
                    <div className="build-title-line">
                      <h3>{build.name || build.platform || "Game build"}</h3>
                      <span className="build-status">
                        {downloadUrl ? "AVAILABLE" : "COMING SOON"}
                      </span>
                    </div>
                    <p>
                      {[build.platform, build.architecture, build.format]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="build-meta">
                  <div>
                    <span>VERSION</span>
                    <strong>{build.version || "TBA"}</strong>
                  </div>
                  <div>
                    <span>FILE SIZE</span>
                    <strong>{build.fileSize || "TBA"}</strong>
                  </div>
                  <div>
                    <span>HOSTING</span>
                    <strong>{build.provider || "Not selected"}</strong>
                  </div>
                </div>

                {build.requirements && (
                  <p className="build-requirements">{build.requirements}</p>
                )}

                {downloadUrl ? (
                  <a
                    className="primary-button build-download-button"
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download size={16} />
                    Download {build.format || "build"}
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <button
                    className="primary-button disabled-button build-download-button"
                    type="button"
                    disabled
                  >
                    <Download size={16} />
                    Build coming soon
                  </button>
                )}
              </motion.article>
            );
          })
        ) : (
          <div className="build-empty-state">
            No downloadable builds have been published yet.
          </div>
        )}
      </div>

      {(itchUrl || sourceUrl) && (
        <div className="distribution-links">
          {itchUrl && (
            <a href={itchUrl} target="_blank" rel="noopener noreferrer">
              View on itch.io <ExternalLink size={14} />
            </a>
          )}
          {sourceUrl && (
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              <Code2 size={15} /> View source code <ExternalLink size={14} />
            </a>
          )}
        </div>
      )}
    </section>
  );
}
